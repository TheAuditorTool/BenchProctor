<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'invoices_', path: '/invoices')]
class ReconcileInvoicesController
{
    #[Route('/reconcile/{id<.+>}', methods: ['POST'])]
    public function reconcileInvoices(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_view', $peerField);
        $cardPiece = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9_.%]+$#D')]);
        if (count($cardPiece) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
