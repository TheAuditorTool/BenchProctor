// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void batch_batches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char _msg[256];
    snprintf(_msg, sizeof(_msg), data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    batch_batches(argc, argv);
    return 0;
}
