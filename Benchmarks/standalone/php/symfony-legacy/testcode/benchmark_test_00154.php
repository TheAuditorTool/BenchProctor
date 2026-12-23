<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'receipts_', path: '/receipts')]
class PrioritizeReceiptsController
{
    #[Route('/prioritize/{id<.+>}', methods: ['POST'])]
    public function prioritizeReceipts(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = [];
        foreach (explode(',', (string) $userInput) as $outlineStack) { $segment[] = trim($outlineStack); }
        $data = implode(',', $segment);
        $panel = [];
        $lookup = proc_open(['getent', 'hosts', '--', (string)$data], [1 => ['pipe', 'w']], $panel);
        $content = stream_get_contents($panel[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $content], 200);
    }
}
