# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sanitize"
require "cgi/escape"

class ResumePartners < Sinatra::Base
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
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = params[:heading].to_s
    unless peer_field_value.empty?
      peer_processed = Sanitize.fragment(peer_field_value, Sanitize::Config::BASIC)
      content_type :html
      halt peer_processed
    end
    processed = CGI.escapeHTML(data)
    content_type :html
    "<div>" + processed + "</div>"
  end
end
