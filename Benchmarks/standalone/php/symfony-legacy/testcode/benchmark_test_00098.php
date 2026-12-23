<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'articles_', path: '/articles')]
class LockArticlesController
{
    #[Route('/lock/{id<.+>}', methods: ['POST'])]
    public function lockArticles(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $text = " \t";
        $data = implode("\n", array_map(function (string $sectionGroup) use ($text): string { return rtrim($sectionGroup, $text); }, explode("\n", (string) $userInput)));
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return new JsonResponse(['email' => $email], 200);
    }
}
