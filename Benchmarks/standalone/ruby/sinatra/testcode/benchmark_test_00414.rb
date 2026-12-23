# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi/escape"

class PublishReceipts < Sinatra::Base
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
  post "/receipts/publish" do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    listing = ->(chunk_panel) { chunk_panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = listing.call(user_input)
    processed = CGI.escapeHTML(data)
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end
end
