# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TransferAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_assets
    user_input = request.headers["Authorization"].to_s
    quote_lot = { payload: user_input.to_s }
    data = quote_lot.fetch(:payload)
    sheet = Array(session[:owned_records])
    topic_tile = data.to_s.strip
    unless topic_tile.match?(/\A\d+\z/) && topic_tile.to_i < sheet.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    text_unit = sheet[topic_tile.to_i].to_s
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", text_unit.to_i])) }
    render json: { archived: archived }
  end
end
