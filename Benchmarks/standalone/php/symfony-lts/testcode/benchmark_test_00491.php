<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'enrollments_', path: '/enrollments')]
class BatchEnrollmentsController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchEnrollments(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
