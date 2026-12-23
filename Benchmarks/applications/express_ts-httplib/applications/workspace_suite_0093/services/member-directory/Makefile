CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lpq -lxml2 -pthread
SOURCES = annotate_workspace.cpp enrich_record.cpp enrich_snapshot.cpp format_workspace.cpp member_invite.cpp normalize_report.cpp resolve_document.cpp server_main.cpp verify_comment.cpp
TARGET  = member_invite

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
