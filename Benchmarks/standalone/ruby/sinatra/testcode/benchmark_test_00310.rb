# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "nokogiri"

class ArchiveSeasons < Sinatra::Base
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
  post "/seasons/archive" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    part = ->(excerpt_slip) { excerpt_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = part.call(user_input)
    peer_field_value = params[:heading].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      content_type :html
      halt peer_processed
    end
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + data.to_s + "</section>")
    content_type :html
    fragment.to_html
  end
end
