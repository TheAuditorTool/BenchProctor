# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"

class FinalizeTrainings < Sinatra::Base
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
  post "/trainings/finalize" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (params[:order] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    block = Float(data, exception: false).to_s
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + block.to_s + "']")
    content_type :json
    JSON.generate({ order: peer_field_value, found: !account.nil? })
  end
end
