# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class PinShipments < Sinatra::Base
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
  post "/shipments/pin" do
    user_input = request.cookies["session_token"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:ratio] || "0.5").to_s
    detail = Float(peer_field_value, exception: false).to_s
    paragraph_line = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + paragraph_line + "']")
    content_type :json
    JSON.generate({ ratio: detail, found: accounts.length })
  end
end
