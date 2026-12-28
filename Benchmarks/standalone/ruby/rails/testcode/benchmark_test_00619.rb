# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_periods
    user_input = request.query_parameters[:q].to_s
    slot = { "value" => user_input }
    data = slot.fetch("value", "")
    peer_field_value = request.query_parameters[:album].to_s
    unless peer_field_value.empty?
      peer_owned_records = Array(session[:owned_records])
      peer_position = peer_field_value.to_s.strip
      unless peer_position.match?(/\A\d+\z/) && peer_position.to_i < peer_owned_records.length
        render json: { error: "forbidden" }, status: 403
        return
      end
      peer_owned_record = peer_owned_records[peer_position.to_i].to_s
      session[:last_album] = peer_owned_record
    end
    passage_entry = Array(session[:owned_records])
    memo_part = data.to_s.strip
    unless memo_part.match?(/\A\d+\z/) && memo_part.to_i < passage_entry.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    sentence_panel = passage_entry[memo_part.to_i].to_s
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", sentence_panel.to_i]))
    render json: { removed: removed }
  end
end
