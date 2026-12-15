CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp audit_decision.cpp enrich_policy.cpp export_profile.cpp resolve_receipt.cpp rotate_snapshot.cpp rule_evaluate.cpp server_main.cpp summarize_manifest.cpp verify_report.cpp
TARGET  = rule_evaluate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
