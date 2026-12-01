CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp archive_snapshot.cpp archive_threshold.cpp build_manifest.cpp collect_decision.cpp httplib_impl.cpp render_digest.cpp resolve_schedule.cpp risk_score.cpp server_main.cpp validate_bundle.cpp
TARGET  = risk_score

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
