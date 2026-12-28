CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp document_edit.cpp enrich_bundle.cpp enrich_header.cpp export_window.cpp normalize_ledger.cpp publish_roster.cpp render_digest.cpp resolve_membership.cpp server_main.cpp
TARGET  = document_edit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
