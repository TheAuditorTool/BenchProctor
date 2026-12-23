<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReviewAssetsController
{
    #[Route(path: '/assets/review/{id<.+>}', name: 'assets_review', methods: ['POST'])]
    public function reviewAssets(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $sheet = " \t";
        $data = implode("\n", array_map(function (string $excerptRow) use ($sheet): string { return rtrim($excerptRow, $sheet); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return new JsonResponse(['email' => $email], 200);
    }
}
