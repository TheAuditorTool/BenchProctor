# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "nokogiri"

class UpdateTenants < Sinatra::Base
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
  post "/tenants/update" do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = CGI.unescape(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    heading_piece = false
    values = reader.each_with_object([]) do |node, record_page|
      heading_piece ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      record_page << node.value if node.value?
    end
    if heading_piece
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
