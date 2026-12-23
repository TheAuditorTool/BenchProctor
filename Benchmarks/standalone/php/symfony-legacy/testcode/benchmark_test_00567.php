<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/invoices/notify', methods: ['POST'])]
class NotifyInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = " \t";
        $data = implode("\n", array_map(function (string $noteExtent) use ($summary): string { return rtrim($noteExtent, $summary); }, explode("\n", (string) $userInput)));
        $portion = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $portion->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
