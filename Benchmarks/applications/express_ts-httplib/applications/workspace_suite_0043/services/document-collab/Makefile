CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_manifest.cpp collect_record.cpp document_edit.cpp normalize_ledger.cpp normalize_report.cpp prune_summary.cpp reconcile_ledger.cpp server_main.cpp verify_window.cpp
TARGET  = document_edit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
