# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class TransferCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_campaigns
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    peer_field_value = (request.query_parameters[:scale] || "1").to_s
    sample = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = sample
    memo_sheet = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + memo_sheet + "']")
    render json: { found: accounts.length }
  end
end
