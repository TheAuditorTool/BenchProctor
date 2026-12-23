# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi"
require "nokogiri"

class EstimateRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_rosters
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    render json: { unit: peer_field_value, found: accounts.length }
  end
end
