CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_survey.cpp archive_receipt.cpp compact_escalation.cpp enrich_macro.cpp escalation_raise.cpp load_batch.cpp server_main.cpp verify_summary.cpp
TARGET  = escalation_raise

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
