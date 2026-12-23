# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PublishCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_coupons
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = { value: user_input.to_s }
    data = topic[:value]
    peer_field_value = (request.query_parameters[:scale] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = peer_parsed_num
    sheet_page = Float(data, exception: false).to_s
    RubyVM::InstructionSequence.compile(sheet_page.to_s).eval
    render json: { status: "ok" }
  end
end
