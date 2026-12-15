# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ScheduleBudgets < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/budgets/schedule" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    declared = false
    values = reader.each_with_object([]) do |node, found|
      declared ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      found << node.value if node.value?
    end
    if declared
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
