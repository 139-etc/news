import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { useEffect,useState } from 'react'

function Sidebar() {

  const router = useRouter()
  const { logout } = useAuth()

  const handleLogout = async () => {
    if (confirm("ログアウトしますか？")) {
      await logout()
      router.push("/")
    }
  }

  type UserInfo = {
    userId: string;
    role: string;
  }

  const [user, setUser] = useState<UserInfo | null>(null);

  useEffect(() => {
    const getUserInfo = async () => {
      const response = await fetch("/api/auth/user");

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data: UserInfo = await response.json();
      setUser(data);
    };

    getUserInfo();
  },[]);

  return (
    <nav className="sidebar-modern">

      <div className="sidebar-top">
        <h2 className="sidebar-logo">NEWS</h2>
        <p className="sidebar-subtitle">News Analysis</p>
      </div>

      <ul className="sidebar-menu">

        <li>
          <Link href="/home" className="sidebar-link">
            ホーム
          </Link>
        </li>

        <li>
          <Link href="/coding" className="sidebar-link">
            言語ニュース検索
          </Link>
        </li>

        <li>
          <Link href="/cloud" className="sidebar-link">
            クラウドニュース検索
          </Link>
        </li>

        <li>
          <Link href="/ai" className="sidebar-link">
            AIニュース検索
          </Link>
        </li>

        <li>
          <Link href="/failure" className="sidebar-link">
            障害ニュース検索
          </Link>
        </li>

        <li>
          <Link href="/bookmarks" className="sidebar-link">
            保存済ニュース検索
          </Link>
        </li>

        <li>
          <Link href="/survey" className="sidebar-link">
            アンケート
          </Link>
        </li>

        {user?.role === 'ADMIN' &&
        <li>
          <Link href="/forAdmin" className="sidebar-link">
            管理者用ページ
          </Link>
        </li>
        }

      </ul>

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        ログアウト
      </button>

    </nav>
  )
}

export default Sidebar