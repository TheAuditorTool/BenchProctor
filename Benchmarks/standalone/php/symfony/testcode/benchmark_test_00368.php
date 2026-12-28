<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'invoices_', path: '/invoices')]
class FinalizeInvoicesController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeInvoices(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = hex2bin($userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
