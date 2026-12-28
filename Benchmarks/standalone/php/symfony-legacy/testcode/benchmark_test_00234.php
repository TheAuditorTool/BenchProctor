<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'invoices_', path: '/invoices')]
class ScheduleInvoicesController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleInvoices(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $entry = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($entry) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $outlineBatch = $request->getSession();
        $outlineBatch->replace(array_merge($outlineBatch->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}
