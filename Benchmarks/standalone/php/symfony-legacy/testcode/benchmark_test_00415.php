<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'invoices_', path: '/invoices')]
class PrioritizeInvoicesController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeInvoices(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $summary = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $summary);
        $segmentEntry = stream_get_contents($summary[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $segmentEntry], 200);
    }
}
