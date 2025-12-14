-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 14 Des 2025 pada 12.39
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `chill_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `moviesdata`
--

CREATE TABLE `moviesdata` (
  `id` int(11) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `title` varchar(255) NOT NULL,
  `rating` varchar(10) DEFAULT NULL,
  `genre` varchar(255) DEFAULT NULL,
  `duration` varchar(50) DEFAULT NULL,
  `releaseDate` varchar(10) DEFAULT NULL,
  `isPremium` tinyint(1) DEFAULT 0,
  `topTenRank` tinyint(1) DEFAULT 0,
  `newEps` tinyint(1) DEFAULT 0,
  `type` enum('film','series') NOT NULL,
  `image` text DEFAULT NULL,
  `imageLandscape` text DEFAULT NULL,
  `progress` varchar(10) DEFAULT NULL,
  `continueWatching` tinyint(1) DEFAULT 0,
  `topRate` tinyint(1) DEFAULT 0,
  `trending` tinyint(1) DEFAULT 0,
  `continueWatchingSeries` tinyint(1) DEFAULT 0,
  `popularSeries` tinyint(1) DEFAULT 0,
  `topRateSeries` tinyint(1) DEFAULT 0,
  `trendingSeries` tinyint(1) DEFAULT 0,
  `continueWatchingFilm` tinyint(1) DEFAULT 0,
  `popularFilm` tinyint(1) DEFAULT 0,
  `topRateFilm` tinyint(1) DEFAULT 0,
  `trendingFilm` tinyint(1) DEFAULT 0,
  `sinopsis` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `moviesdata`
--

INSERT INTO `moviesdata` (`id`, `createdAt`, `title`, `rating`, `genre`, `duration`, `releaseDate`, `isPremium`, `topTenRank`, `newEps`, `type`, `image`, `imageLandscape`, `progress`, `continueWatching`, `topRate`, `trending`, `continueWatchingSeries`, `popularSeries`, `topRateSeries`, `trendingSeries`, `continueWatchingFilm`, `popularFilm`, `topRateFilm`, `trendingFilm`, `sinopsis`) VALUES
(7, '2025-12-13 08:40:20', 'Demon Slayer', '8.7', 'Action, Anime, Fantasy', '55 Episode', '2025', 0, 1, 1, 'series', 'https://ik.imagekit.io/5bezun0uk/p_kny.png?updatedAt=1763620844877', 'https://ik.imagekit.io/5bezun0uk/l_KNY.jpeg?updatedAt=1763620840596', '10', 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 'Tanjiro Kamado bergabung dengan Demon Slayer Corps setelah keluarganya dibunuh oleh iblis dan adiknya Nezuko berubah menjadi iblis. Ia bertekad mencari cara untuk mengembalikan Nezuko menjadi manusia kembali.'),
(15, '2025-12-14 09:25:40', 'Blue Lock edit judul', '8.5 edit', 'Sports, Anime, Psychological', '26 eps edit eps', '2023', 0, 0, 0, 'series', '/uploads/portrait-1765704339873-441295141.png', '/uploads/landscape-1765704339888-18127654.png', '0', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'In a world where Japan desperately needs a striker who can lead them to victory in the World Cup, the Japan Football Union creates the Blue Lock - an intense, high-tech prison-like facility designed to create the world\'s greatest egotistical striker. 300 high school forwards are invited to participate, but only one will emerge as the ultimate striker and lead Japan to glory.');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `avatar` text DEFAULT NULL,
  `verification_token` varchar(255) DEFAULT NULL,
  `is_verified` tinyint(1) DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `avatar`, `verification_token`, `is_verified`, `createdAt`) VALUES
(1, 'tpangestu', 'tripangestu28@gmail.com', '$2b$10$90bglwruNkTSLZEYSz1iMOpspngt4Bq5jZdtcOz4rrp.6yP1B5bnK', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/82.jpg', NULL, 1, '2025-12-13 08:54:10'),
(2, 'testuser', 'testuser@example.com', '$2b$10$CQOKjE.BYE5O2w38US3TNumCVtymIYKxtIXJ9EpLQjrg02wU5H.BK', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/45.jpg', '550e8400-e29b-41d4-a716-446655440000', 0, '2025-12-13 08:54:10'),
(6, 'Test Debug', 'debug.test@example.com', '$2b$10$pqK44km/i2k0LVfoEBktFu8UK7X27eN5GKJdkU.nDVxmFyLp0OTOe', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/69.jpg', '381de1a9-4a8e-4dbc-8c66-aba278176bec', 0, '2025-12-13 09:49:50'),
(7, 'Test Fixed', 'test.fixed@example.com', '$2b$10$EvwMJffMCf0IT5jWfS33d.VCq6SO14Ols7tPI4lsaqXlHZMhl/pQ2', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/82.jpg', NULL, 1, '2025-12-13 09:57:46'),
(8, 'testuser2', 'test2@example.com', '$2b$10$.TYBokakbORVsuhy.gnwwO.09H0qhlC265vue8AiiD3JjIvLh/mz2', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/59.jpg', NULL, 1, '2025-12-13 10:25:28'),
(9, 'testuser9', 'test9@example.com', '$2b$10$0U2JpKKbdlDXoYAm4iXoue1khCHWxYyrR1jB7AOOfhAVxNB2llMvC', 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/36.jpg', NULL, 1, '2025-12-13 12:04:03'),
(11, 'babang', 'bang@example.com', '$2b$10$pARcREzvr02Z1l5JT.NouenDG3u4fdIoet80Cl6fQKyFnMyCIxjmW', '/uploads/avatar-1765640091012-907864528.jpeg', NULL, 1, '2025-12-13 15:34:51'),
(12, 'cihuy', 'cihuy@example.com', '$2b$10$2XThdIhuTLIDKzn0aXTrDe4JTxrKL/4qyY/xspyYMV7f8zlr1ow9y', '/uploads/avatar-12-1765641388230-537095779.jpeg', NULL, 1, '2025-12-13 15:50:25'),
(13, 'tes regis', 'tes-regis@example.com', '$2b$10$G91E6rSAz40eE91fMT7uZuHELXMDZ8xWnxqiYIm8/GqVMBFdpTWBW', '/uploads/avatar-13-1765700941916-125127419.jpeg', NULL, 1, '2025-12-14 07:03:52');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `moviesdata`
--
ALTER TABLE `moviesdata`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `moviesdata`
--
ALTER TABLE `moviesdata`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
