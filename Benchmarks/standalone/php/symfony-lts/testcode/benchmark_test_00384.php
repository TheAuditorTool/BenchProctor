<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'branches_', path: '/branches')]
class ArchiveBranchesController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveBranches(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->headers->get('X-Theme', 'light');
        setcookie('__Secure-theme', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::create('session')->withValue((string)$data)->withPath('/')->withSecure(true)->withHttpOnly(true)->withSameSite('strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
