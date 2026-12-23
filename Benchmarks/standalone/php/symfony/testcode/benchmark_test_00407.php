<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'invoices_', path: '/invoices')]
class ExtendInvoicesController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendInvoices(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $heading = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $heading['value'];
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $partExtent = '/var/app/data/' . $data;
        $content = file_get_contents($partExtent);
        return new JsonResponse(['content' => $content], 200);
    }
}
