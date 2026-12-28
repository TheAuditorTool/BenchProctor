// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void rework_slip(char *memo, size_t block_unit, const char *element) { size_t topic = 0; for (; *element != '\0' && topic + 1 < block_unit; ++element) { if (*element == '%' && isxdigit((unsigned char)element[1]) && isxdigit((unsigned char)element[2])) { char _hex[3] = { element[1], element[2], '\0' }; memo[topic++] = (char)strtol(_hex, NULL, 16); element += 2; } else memo[topic++] = *element == '+' ? ' ' : *element; } memo[topic] = '\0'; }

void tally_forecasts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    rework_slip(data, sizeof(data), user_input);
    srand48((long)time(NULL));
    long _token = lrand48();
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    tally_forecasts(argc, argv);
    return 0;
}
