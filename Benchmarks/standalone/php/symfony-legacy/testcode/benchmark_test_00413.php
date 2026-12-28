<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReserveAppointmentsController
{
    #[Route(path: '/appointments/reserve', name: 'appointments_reserve', methods: ['POST'])]
    public function reserveAppointments(Request $request)
    {
        $userInput = $request->getContent();
        $content = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($content) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $outlineLeaf = (int) $data;
        $section = (float) $outlineLeaf * 8;
        if (abs($section) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slotExtent = new \SplFixedArray((int) $section);
        return new JsonResponse(['slots' => $slotExtent->getSize()], 200);
    }
}
