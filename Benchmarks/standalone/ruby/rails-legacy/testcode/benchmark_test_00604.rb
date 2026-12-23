# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DuplicateRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_rentals
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Expanded"] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    listing = Float(data, exception: false).to_s
    output = IO.popen(["ruby", "-e", listing.to_s], &:read)
    render json: { expanded: peer_parsed_bool, output: output }
  end
end
