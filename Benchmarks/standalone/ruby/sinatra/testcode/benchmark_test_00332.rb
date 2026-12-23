# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class TransferUnits < Sinatra::Base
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
  post "/units/transfer" do
    user_input = request.cookies["session_token"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:ratio] || "0.5").to_s
    memo = Float(peer_field_value, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    content_type :json
    JSON.generate({ ratio: memo, found: accounts.length })
  end
end
