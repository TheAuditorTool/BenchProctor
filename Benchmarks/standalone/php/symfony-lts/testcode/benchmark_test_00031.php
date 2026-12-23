<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class TrackAllocationsController
{
    #[Route(path: '/allocations/track', name: 'allocations_track', methods: ['POST'])]
    public function trackAllocations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = ['value' => $userInput];
        $data = $slot['value'] ?? '';
        $peerField = (string) $request->query->get('scale', '1');
        $detailStack = (float)$peerField;
        $excerpt = (float)$data;
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $excerpt . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['scale' => $detailStack, 'result' => $result], 200);
    }
}
