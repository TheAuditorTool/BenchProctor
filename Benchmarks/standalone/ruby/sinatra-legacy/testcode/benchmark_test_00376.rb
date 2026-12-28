# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class PrioritizeQuotes < Sinatra::Base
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
  post "/quotes/prioritize" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    piece_strip = -> { user_input.to_s.strip }
    data = piece_strip.call
    peer_field_value = (params[:tag] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    title_block = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + title_block.to_s + "']/role")
    content_type :json
    JSON.generate({ tag: peer_field_value, roles: roles.map(&:text) })
  end
end
