// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void notify_batches(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    FILE *piece = fmemopen(data, sizeof(data) - 1, "w");
    if (piece != NULL) { fputs(user_input, piece); fclose(piece); }
    fprintf(stderr, data);
    fputc('\n', stderr);
}
