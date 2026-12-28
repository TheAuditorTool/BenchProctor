# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_allocations
    user_input = params[:id].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = request.headers["X-Drafts"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_drafts] = !peer_field_value.empty?
    piece_group = Array(session[:owned_records])
    passage_part = data.to_s.strip
    unless passage_part.match?(/\A\d+\z/) && passage_part.to_i < piece_group.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    outline_part = piece_group[passage_part.to_i].to_s
    removed = ActiveRecord::Base.connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", outline_part.to_i]))
    render json: { removed: removed }
  end
end
