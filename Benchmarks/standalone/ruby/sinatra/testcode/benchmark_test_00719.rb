# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"

class DetailMemberships < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:ratio] || "0.5").to_s
    item = Float(peer_field_value, exception: false).to_s
    caption_part = Float(data, exception: false).to_s
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + caption_part.to_s + "']")
    content_type :json
    JSON.generate({ ratio: item, found: !account.nil? })
  end
end
