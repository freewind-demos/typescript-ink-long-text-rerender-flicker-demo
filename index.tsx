import {Box, Text, render, useApp, useInput} from "ink"
import {type FC, useEffect, useMemo, useState} from "react"

// 每行重复的基础句子
const baseSentence =
  "Ink 会在整棵组件树变化时重绘终端。观察长文本每秒只多一个字时，屏幕会不会闪。"

// 初始行数
const initialRepeatCount = 120

// 每秒追加的单个字符
const growChar = "字"

// 定时器间隔（毫秒）
const tickIntervalMs = 1000

// 生成指定行数的长文本
const buildLongText = (lineCount: number): string => {
  return Array.from({length: lineCount}, (_, lineIndex) => {
    return `[${String(lineIndex + 1).padStart(3, "0")}] ${baseSentence}`
  }).join("\n")
}

const App: FC = () => {
  const {exit} = useApp()

  // 初始长文本
  const initialText = useMemo(() => buildLongText(initialRepeatCount), [])

  // 每秒只在末尾追加 growChar
  const [text, setText] = useState(initialText)

  useEffect(() => {
    const timer = setInterval(() => {
      setText((currentText) => currentText + growChar)
    }, tickIntervalMs)

    return () => {
      clearInterval(timer)
    }
  }, [])

  useInput((input) => {
    if (input === "q") {
      exit()
    }
  })

  return (
    <Box flexDirection="column">
      <Text bold>Ink 长文本增字重绘闪屏观察</Text>
      <Text dimColor>每 {tickIntervalMs / 1000}s 末尾 +1「{growChar}」| q 退出</Text>
      <Box marginTop={1}>
        <Text wrap="wrap">{text}</Text>
      </Box>
    </Box>
  )
}

render(<App />)
