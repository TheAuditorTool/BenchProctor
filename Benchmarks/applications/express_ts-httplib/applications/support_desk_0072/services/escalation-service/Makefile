CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_index.cpp annotate_report.cpp build_macro.cpp compact_schedule.cpp escalation_raise.cpp prune_profile.cpp reconcile_bundle.cpp server_main.cpp
TARGET  = escalation_raise

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
