# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ReassignGuests < Sinatra::Base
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
  post Mustermann.new("/guests/reassign/*id") do
    user_input = params[:id].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + processed.to_s + "</section>")
    content_type :html
    fragment.to_html
  end
end
