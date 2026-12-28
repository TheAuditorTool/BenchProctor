# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TransferMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_milestones
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = +""
    data << user_input.to_s
    column = data.to_s
    unless column.start_with?("/") && !column.start_with?("//") && !column.include?("\\") && !column.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    response.headers["Refresh"] = "0; url=" + column.to_s
    head :ok
  end
end
