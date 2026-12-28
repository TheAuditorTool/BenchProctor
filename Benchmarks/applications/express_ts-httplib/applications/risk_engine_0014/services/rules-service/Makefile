CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp fetch_decision.cpp publish_decision.cpp reconcile_batch.cpp resolve_threshold.cpp rule_evaluate.cpp server_main.cpp validate_record.cpp validate_window.cpp
TARGET  = rule_evaluate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
