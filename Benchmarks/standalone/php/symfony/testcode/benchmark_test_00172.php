<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReconcilePrescriptionsController
{
    #[Route(path: '/prescriptions/reconcile', name: 'prescriptions_reconcile', methods: ['POST'])]
    public function reconcilePrescriptions(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $extent = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $extent->value();
        $panelRow = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $panelRow . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
