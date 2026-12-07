import type { CSSVars } from '../cssvars'
import { IconArrowRight } from './icons'

const ITEMS = [
  {
    metric: '0.5.1',
    title: 'scriptc 严格模式',
    desc: '发布构建改用 scriptc 0.5.1 并以 --strict 编译：会复制值的转换、落在动态层的函数与性能提示都会让构建失败，确需保留的边界用 // scriptc-allow 注明原因。',
  },
  {
    metric: '--checkers N',
    title: '按内存预算准入',
    desc: '--checkers N 现在是上限：运行按内存估算接纳检查器，绝不少于 4 个，--extendedDiagnostics 报告 measured: memory fits X of N；固定的数量仍参与运行学习规则。',
  },
  {
    metric: 'API',
    title: '批量查询与更懒的启动',
    desc: 'getPropertyOfTypes 一次返回多个命名类型的属性，areTypesAssignable 一次判断多组类型对；默认库文件在程序首次用到时才加载，API 会话也会释放不再保留的程序内存。',
  },
]

export default function Release() {
  return (
    <section id="releases" className="releases">
      <div className="release-inner">
        <div className="release-head rv">
          <h2>0.2.0：更严格的构建，更少的检查工作</h2>
          <p>
            12 月 7 日发布：0.2 系列改用 scriptc 0.5.1，发布构建启用严格模式；检查器按内存预算准入、多线程诊断保持确定，
            并新增批量 API 查询、更懒的启动与 API 会话的内存回收。
          </p>
          <a
            className="release-link"
            href="https://github.com/vercel-labs/tsc-ts/blob/main/CHANGELOG.md"
            target="_blank"
            rel="noreferrer"
          >
            查看完整更新日志
            <IconArrowRight size={14} />
          </a>
        </div>
        <ul className="release-list rv" style={{ '--d': '90ms' } as CSSVars}>
          {ITEMS.map((it) => (
            <li key={it.metric}>
              <span className={`release-metric${it.metric.startsWith('--') ? ' code' : ''}`}>
                {it.metric}
              </span>
              <div className="release-copy">
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
