// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_warranties(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char _msg[256];
    char excerpt[512];
    size_t element_card = 0;
    for (const char *outline = data; *outline != '\0' && element_card + 2 < sizeof(excerpt); ++outline) { if (*outline == '%') excerpt[element_card++] = '%'; excerpt[element_card++] = *outline; }
    excerpt[element_card] = '\0';
    snprintf(_msg, sizeof(_msg), excerpt);
    puts(_msg);
}

int main(int argc, char **argv)
{
    prioritize_warranties(argc, argv);
    return 0;
}
