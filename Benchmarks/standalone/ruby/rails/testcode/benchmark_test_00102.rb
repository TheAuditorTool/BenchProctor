# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApproveWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_warehouses
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    remark_unit = { payload: user_input.to_s }
    data = remark_unit.fetch(:payload)
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
