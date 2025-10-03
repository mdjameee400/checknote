import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Bold, Italic, Underline, List, ListOrdered, CheckSquare } from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor = ({ value, onChange, placeholder }: RichTextEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const insertList = (ordered: boolean) => {
    execCommand(ordered ? "insertOrderedList" : "insertUnorderedList");
  };

  const insertCheckbox = () => {
    const checkbox = '<input type="checkbox" style="margin-right: 8px;" /> ';
    document.execCommand("insertHTML", false, checkbox);
    editorRef.current?.focus();
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 p-2 border-b border-border bg-muted/30 rounded-t-lg">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => execCommand("bold")}
          className="hover:bg-primary/10"
        >
          <Bold className="w-4 h-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => execCommand("italic")}
          className="hover:bg-primary/10"
        >
          <Italic className="w-4 h-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => execCommand("underline")}
          className="hover:bg-primary/10"
        >
          <Underline className="w-4 h-4" />
        </Button>
        <div className="w-px bg-border" />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => insertList(false)}
          className="hover:bg-primary/10"
        >
          <List className="w-4 h-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => insertList(true)}
          className="hover:bg-primary/10"
        >
          <ListOrdered className="w-4 h-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={insertCheckbox}
          className="hover:bg-primary/10"
        >
          <CheckSquare className="w-4 h-4" />
        </Button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`min-h-[300px] p-4 border border-border rounded-b-lg bg-background transition-all duration-300 outline-none ${
          isFocused ? "ring-2 ring-primary ring-offset-2" : ""
        }`}
        style={{ whiteSpace: "pre-wrap" }}
        data-placeholder={placeholder}
      />
    </div>
  );
};

export default RichTextEditor;
