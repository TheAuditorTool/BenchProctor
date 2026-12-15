<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'suppliers_', path: '/suppliers')]
class CloseSuppliersController
{
    #[Route('/close', methods: ['POST'])]
    public function closeSuppliers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = vsprintf('%1$s', [$userInput]);
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $parsedBool . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
