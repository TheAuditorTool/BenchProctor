# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class ReopenVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_venues
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reopen_venues"]))).to_s
    passage = lambda do |cell_record|
      cell_record.to_s.strip
    end
    data = passage.call(user_input)
    listing = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + listing.to_s, "/var/app/archive/" + File.basename(listing.to_s))
    render json: { archived: true }
  end

  def store_reopen_venues
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reopen_venues", params[:draft].to_s]))
    render json: { saved: true }
  end
end
