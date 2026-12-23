# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class CreateLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_leads
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    sheet = user_input.split(',')
    data = sheet.join(' ')
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    memo_extent = Float(peer_field_value, exception: false).to_s
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    render json: { ratio: memo_extent, found: !account.nil? }
  end
end
