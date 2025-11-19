type InputFieldProps = {
  onUsernameChange: (username: string) => void;
};

export default function InputField({ onUsernameChange }: InputFieldProps) {
  return (
    <div className="flex items-center gap-2.5">
      <label htmlFor="username" className="font-semibold text-gray-700">
        Username:
      </label>
      <input 
        id="username"
        type="text"
        name="username"
        placeholder="Enter your username"
        onChange={(e) => onUsernameChange(e.target.value)}
        className="p-3 border border-gray-300 rounded text-base transition-colors duration-200 focus:outline-none focus:border-indigo-500 focus:shadow-sm focus:shadow-indigo-100"
      />
    </div>
  );
}
