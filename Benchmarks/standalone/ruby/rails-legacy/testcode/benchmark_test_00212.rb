# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class ArchiveEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_estimates
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    text_piece = { payload: user_input.to_s }
    data = text_piece.fetch(:payload)
    page_card = data.to_s
    page_card = "'" + page_card if page_card.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [page_card, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
