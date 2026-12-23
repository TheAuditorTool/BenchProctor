<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'rentals_', path: '/rentals')]
class MergeRentalsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeRentals(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = ['value' => $userInput];
        $data = $excerpt['value'] ?? '';
        $peerField = (string) $request->query->get('scale', '1');
        $snapshotTile = (float)$peerField;
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $data . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['scale' => $snapshotTile, 'result' => $result], 200);
    }
}
