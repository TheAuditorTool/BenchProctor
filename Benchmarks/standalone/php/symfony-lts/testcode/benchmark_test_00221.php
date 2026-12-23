<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'fulfillments_', path: '/fulfillments')]
class PlanFulfillmentsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planFulfillments(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = " \t";
        $data = implode("\n", array_map(function (string $excerptCard) use ($page): string { return rtrim($excerptCard, $page); }, explode("\n", (string) $userInput)));
        file_put_contents('/var/uploads/' . $data, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
