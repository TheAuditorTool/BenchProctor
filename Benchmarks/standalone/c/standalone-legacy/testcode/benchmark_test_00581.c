// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>

struct c_payload { const char *value; };

void summarize_leases(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    xmlTextReaderPtr _reader = xmlReaderForMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_reader != NULL) {
        while (xmlTextReaderRead(_reader) == 1) {
            const unsigned char *_text = xmlTextReaderConstValue(_reader);
            if (_text != NULL) fputs((const char *)_text, stdout);
        }
        xmlFreeTextReader(_reader);
    }
}
