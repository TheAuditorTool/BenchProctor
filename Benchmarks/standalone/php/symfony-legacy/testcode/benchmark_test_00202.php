<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'receipts_', path: '/receipts')]
class UpdateReceiptsController
{
    #[Route('/update/{id<.+>}', methods: ['POST'])]
    public function updateReceipts(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = substr((string) $userInput, 0, 1048576);
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
