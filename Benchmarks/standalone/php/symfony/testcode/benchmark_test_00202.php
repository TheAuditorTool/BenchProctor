<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/purchases/summarize', methods: ['POST'])]
class SummarizePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $heading = " \t";
        $data = implode("\n", array_map(function (string $portionEntry) use ($heading): string { return rtrim($portionEntry, $heading); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('expanded', 'no');
        $record = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_expanded', $record);
        $draft = $request->getSession();
        $draft->replace(array_merge($draft->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}
