# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi"
require "nokogiri"
require "erb"

class PinVouchers < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = params[:banner].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      content_type :html
      halt peer_processed
    end
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + ERB::Util.html_escape(data.to_s) + "</section>")
    content_type :html
    fragment.to_html
  end
end
